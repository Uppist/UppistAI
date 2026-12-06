/** @format */

import ContactContainer from "./ContactContainer";
import SearchDownload from "./SearchDownload";
import { useSearchParams } from "react-router-dom";
import ContactHistory from "./History/ContactHistory";
import { useContext, useState } from "react";
import { ContactContext } from "../../../contexts/Context";
import PaginationRounded from "../../../components/Buttons";

export default function Contacts({ showRoute }) {
  const { contacts, getContactDetail } = useContext(ContactContext);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [hasActiveFilter, setHasActiveFilter] = useState(false);

  const [searchParams] = useSearchParams();

  const active = searchParams.has("history");
  const visibleContacts = hasActiveFilter ? filteredContacts : contacts || [];

  return (
    <>
      <div className="flex flex-col gap-y-5 p-6 pr-8">
        {active && showRoute ? (
          <ContactHistory />
        ) : (
          <>
            <SearchDownload
              contacts={contacts || []}
              setFilteredContacts={setFilteredContacts}
              setHasActiveFilter={setHasActiveFilter}
            />
            <div className="h-120 overflow-scroll no-scrollbar">
              {filteredContacts.length === 0 && hasActiveFilter && (
                <div className="flex flex-col gap-y-2 items-center justify-center h-full">
                  <span className="text-light-black text-sm font-semibold">
                    No contacts found.
                  </span>
                </div>
              )}
              <ContactContainer
                contacts={visibleContacts}
                getContactDetail={getContactDetail}
              />
            </div>
            <PaginationRounded />
          </>
        )}
      </div>
    </>
  );
}
