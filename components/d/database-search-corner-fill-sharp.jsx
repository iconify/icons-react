import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ww-402xpk {
  fill: currentColor;
  d: path("M4 8.851V11c0 .197.112.376.235.522c.26.307.613.527.969.705a7 7 0 0 0 1.667.559c1.463.309 3.107.291 4.558-.069a.998.998 0 1 1 .482 1.94c-1.744.434-3.694.457-5.453.086c-.855-.181-1.696-.46-2.458-.892V16c0 .536.798 1.024 1.204 1.227C6.34 17.794 7.743 18 9 18a10.3 10.3 0 0 0 2.003-.188a1 1 0 0 1 .386 1.962c-.787.153-1.587.229-2.389.226c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16V6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v5.471a1 1 0 0 1-2 0v-2.62c-2.712 1.537-7.288 1.537-10 0m17.321 11.056l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="ww-402xpk"/>`,
		"fallback": "coolicons:database-search-corner-fill-sharp",
	});
}

export default Component;
