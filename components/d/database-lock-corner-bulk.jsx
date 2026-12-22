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

.r5lpn3fmf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v4.797c0 .357-.191.687-.5.866a5 5 0 0 0-1.575 1.431a5 5 0 0 0-.84 1.955c-.032.16-.101.31-.203.436A4.02 4.02 0 0 0 12 18v.83c0 .487-.351.903-.831.986a12.8 12.8 0 0 1-4.711-.073c-1.337-.283-2.845-.86-3.75-1.929C2.276 17.302 2 16.676 2 16Z");
}

.tlso83_hp {
  d: path("M4 6c0 .536.798 1.024 1.204 1.227c2.068 1.033 5.524 1.033 7.592 0c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522a1 1 0 0 1 2 0c0 .676-.276 1.302-.708 1.814c-.435.514-1.003.902-1.602 1.202C12.268 9.727 10.578 10 9 10a12.3 12.3 0 0 1-2.542-.257c-1.337-.283-2.845-.86-3.75-1.929C2.276 7.302 2 6.676 2 6a1 1 0 0 1 2 0m-2 5a1 1 0 0 1 2 0c0 .197.112.376.235.522c.583.689 1.785 1.084 2.636 1.264c1.52.321 3.266.291 4.762-.123a1.001 1.001 0 0 1 .534 1.928A11.8 11.8 0 0 1 9 15c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 12.302 2 11.676 2 11m13 5a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733Zm4 0a1 1 0 0 0-2 0Z");
}
</style><g class="cuyn6tgcc"><path class="r5lpn3fmf"/><path class="tlso83_hp"/></g>`,
		"fallback": "coolicons:database-lock-corner-bulk",
	});
}

export default Component;
