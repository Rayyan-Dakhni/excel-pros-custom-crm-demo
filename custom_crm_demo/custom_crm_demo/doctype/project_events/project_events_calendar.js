frappe.views.calendar["Project Events"] = {
	field_map: {
		start: "start_date",
		end: "end_date",
		id: "name",
		allDay: "all_day",
		convertToUserTz: "convert_to_user_tz",
	},

	// Optional: show something meaningful on the event
	// title_field: "subject",  // if you have one
};
