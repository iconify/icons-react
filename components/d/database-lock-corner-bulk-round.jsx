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

.i8p-isewc {
  d: path("M4 6c0 .536.798 1.024 1.204 1.227c2.068 1.033 5.524 1.033 7.592 0c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522a1 1 0 0 1 2 0c0 .676-.276 1.302-.708 1.814c-.435.514-1.003.902-1.602 1.202C12.268 9.727 10.578 10 9 10a12.3 12.3 0 0 1-2.542-.257c-1.337-.283-2.845-.86-3.75-1.929C2.276 7.302 2 6.676 2 6a1 1 0 0 1 2 0m-2 5a1 1 0 0 1 2 0c0 .197.112.376.235.522c.583.689 1.785 1.084 2.636 1.264c1.52.321 3.266.291 4.762-.123a1.001 1.001 0 0 1 .534 1.928A11.8 11.8 0 0 1 9 15c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 12.302 2 11.676 2 11m19 5.764A3 3 0 0 1 19 22h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0ZM19 16a1 1 0 0 0-2 0Z");
}

.xg90inbzq {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v4.797c0 .357-.191.687-.5.866a4.94 4.94 0 0 0-1.763 1.714a5 5 0 0 0-.739 2.347a1 1 0 0 1-.164.494A5 5 0 0 0 12 18.856a1 1 0 0 1-.83.959c-1.562.27-3.16.243-4.712-.072c-1.337-.283-2.845-.86-3.75-1.929C2.276 17.302 2 16.676 2 16Z");
}
</style><g class="cuyn6tgcc"><path class="xg90inbzq"/><path class="i8p-isewc"/></g>`,
		"fallback": "coolicons:database-lock-corner-bulk-round",
	});
}

export default Component;
