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
		"content": `<style>.wlw3xybyq {
  fill: currentColor;
  d: path("M4.5 7a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m2.354 2.646a.5.5 0 0 0-.708 0L3.5 12.293l-.646-.646a.5.5 0 1 0-.708.707l1 1a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0 0-.708M15 5c.607.456 1 1.182 1 2v1.5a4.5 4.5 0 0 1-4.5 4.5H9.792q.137-.483.185-1H11.5A3.5 3.5 0 0 0 15 8.5zM6.086 1a1.5 1.5 0 0 1 1.06.44L8.207 2.5H11.5A2.5 2.5 0 0 1 14 5v3.5a2.5 2.5 0 0 1-2.5 2.5H9.977a5.5 5.5 0 0 0-.185-1H11.5A1.5 1.5 0 0 0 13 8.5V5a1.5 1.5 0 0 0-1.5-1.5H8.207l-1.06 1.06A1.5 1.5 0 0 1 6.085 5H3v1.208a5.5 5.5 0 0 0-1 .393V3.44q0-.024.002-.047A2.5 2.5 0 0 1 4.5 1zM4.5 2A1.5 1.5 0 0 0 3 3.5V4h3.086a.5.5 0 0 0 .353-.146L7.293 3l-.854-.854A.5.5 0 0 0 6.086 2z");
}
</style><path class="wlw3xybyq"/>`,
		"fallback": "fluent:folder-multiple-checkmark-16-regular",
	});
}

export default Component;
