import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.b61s9mbpm {
  fill: currentColor;
  d: path("M11.25 1c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 11.25 15h-6.5A1.75 1.75 0 0 1 3 13.25V2.75C3 1.784 3.784 1 4.75 1zm-6.5 1a.75.75 0 0 0-.75.75v10.5c0 .414.336.75.75.75h6.5a.75.75 0 0 0 .75-.75V2.75a.75.75 0 0 0-.75-.75zM6 11.5a.5.5 0 0 1 .5.5v.5a.5.5 0 0 1-.5.5h-.5a.5.5 0 0 1-.5-.5V12a.5.5 0 0 1 .5-.5zm2.25 0a.5.5 0 0 1 .5.5v.5a.5.5 0 0 1-.5.5h-.5a.5.5 0 0 1-.5-.5V12a.5.5 0 0 1 .5-.5zm2.25 0a.5.5 0 0 1 .5.5v.5a.5.5 0 0 1-.5.5H10a.5.5 0 0 1-.5-.5V12a.5.5 0 0 1 .5-.5zM8 3.5a.5.5 0 0 1 .455.293l2.5 5.5a.5.5 0 0 1-.91.414L9.269 8H6.73l-.776 1.707a.5.5 0 0 1-.91-.414l2.5-5.5l.035-.064A.5.5 0 0 1 8 3.5M7.186 7h1.628L8 5.208z");
}
</style><path class="b61s9mbpm"/>`,
		"fallback": "fluent:document-theme-16-regular",
	});
}

export default Component;
