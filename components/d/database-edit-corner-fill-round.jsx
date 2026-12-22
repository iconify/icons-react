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
		"content": `<style>.vcbz0ab7a {
  fill: currentColor;
  d: path("M4 8.851V11c0 .197.112.376.235.522c.26.307.613.527.969.705a7 7 0 0 0 1.667.559a10.5 10.5 0 0 0 4.319-.013a1 1 0 0 1 .428 1.954a12.7 12.7 0 0 1-5.16.016c-.855-.181-1.696-.46-2.458-.892V16c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 17.794 7.743 18 9 18q.425 0 .848-.032A.999.999 0 1 1 10 19.962c-1.876.143-3.996-.099-5.69-.946c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16V6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v4.535a1 1 0 0 1-2 0V8.851c-2.712 1.537-7.288 1.537-10 0M13 18c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1Z");
}
</style><path class="vcbz0ab7a"/>`,
		"fallback": "coolicons:database-edit-corner-fill-round",
	});
}

export default Component;
