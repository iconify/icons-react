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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.h3agm8bdt {
  d: path("M4 6c0 .536.798 1.024 1.204 1.227c2.068 1.033 5.524 1.033 7.592 0c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522a1 1 0 0 1 2 0c0 .676-.276 1.302-.708 1.814c-.435.514-1.003.902-1.602 1.202C12.268 9.727 10.578 10 9 10a12.3 12.3 0 0 1-2.542-.257c-1.337-.283-2.845-.86-3.75-1.929C2.276 7.302 2 6.676 2 6a1 1 0 0 1 2 0m-2 5a1 1 0 0 1 2 0c0 .197.112.376.235.522c.583.689 1.785 1.084 2.636 1.264a10.5 10.5 0 0 0 4.319-.013a1 1 0 0 1 .428 1.954c-.86.185-1.738.276-2.618.273c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 12.302 2 11.676 2 11m11.293 6.293L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1v-3c0-.265.105-.52.293-.707");
}

.n2ocg_b-l {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v5.336c0 .265-.105.52-.293.707l-3.832 3.832A3 3 0 0 0 11 18v.959c0 .52-.399.953-.917.997c-1.899.158-4.058-.083-5.773-.94c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16Z");
}
</style><g class="cuyn6tgcc"><path class="n2ocg_b-l"/><path class="h3agm8bdt"/></g>`,
		"fallback": "coolicons:database-edit-corner-bulk-round",
	});
}

export default Component;
