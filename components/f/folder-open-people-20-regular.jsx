import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.zhe2pxbok {
  fill: currentColor;
  d: path("M14.4 15a1.6 1.6 0 0 1 1.6 1.6c0 1.183-.8 2.4-3 2.4s-3-1.217-3-2.4a1.6 1.6 0 0 1 1.6-1.6zm3.401 0a1.2 1.2 0 0 1 1.2 1.2c0 .888-.6 1.8-2.25 1.8h-.047A3.4 3.4 0 0 0 17 16.6a2.6 2.6 0 0 0-.55-1.6zM7.086 3a1.5 1.5 0 0 1 1.06.44L9.708 5H13.5A2.5 2.5 0 0 1 16 7.5v.505h.496c1.802 0 2.97 1.824 2.324 3.425a2.26 2.26 0 0 0-.84-.703a1.5 1.5 0 0 0-1.484-1.722H7.1a2 2 0 0 0-1.732 1L3.205 13.75a1.502 1.502 0 0 0 1.08 2.234q.106.015.22.016H9.07a2.6 2.6 0 0 0-.07.6q.001.199.025.4H4.5a2.46 2.46 0 0 1-1.623-.599A2.5 2.5 0 0 1 2 14.461V5.5A2.5 2.5 0 0 1 4.5 3zM13 10.5a1.75 1.75 0 1 1 0 3.5a1.75 1.75 0 0 1 0-3.5m4 1a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5M4.5 4A1.5 1.5 0 0 0 3 5.5v6.605l1.501-2.6a3 3 0 0 1 2.598-1.5H15V7.5A1.5 1.5 0 0 0 13.5 6h-4a.5.5 0 0 1-.353-.146L7.44 4.146A.5.5 0 0 0 7.086 4z");
}
</style><path class="zhe2pxbok"/>`,
		"fallback": "fluent:folder-open-people-20-regular",
	});
}

export default Component;
