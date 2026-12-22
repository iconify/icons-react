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

.n_dgv493p {
  d: path("M4 6c0 .536.798 1.024 1.204 1.227c2.068 1.033 5.524 1.033 7.592 0c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522a1 1 0 0 1 2 0c0 .676-.276 1.302-.708 1.814c-.435.514-1.003.902-1.602 1.202C12.268 9.727 10.578 10 9 10a12.3 12.3 0 0 1-2.542-.257c-1.337-.283-2.845-.86-3.75-1.929C2.276 7.302 2 6.676 2 6a1 1 0 0 1 2 0m-2 5a1 1 0 0 1 2 0c0 .197.112.376.235.522c.583.689 1.785 1.084 2.636 1.264c1.421.3 2.993.291 4.408-.034a1 1 0 0 1 1.199.751a1 1 0 0 1-.751 1.199c-.895.202-1.81.302-2.727.298c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 12.302 2 11.676 2 11m19 5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1a3 3 0 1 1 6 0m-2 0a1 1 0 0 0-2 0Z");
}

.u6o3dpq5o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v4.797a1 1 0 0 1-.5.866a5 5 0 0 0-1.352 1.142a5 5 0 0 0-.873 1.54a1 1 0 0 1-.277.414A3 3 0 0 0 12 17v1.83c0 .487-.351.903-.831.986a12.8 12.8 0 0 1-4.711-.073c-1.337-.283-2.845-.86-3.75-1.929C2.276 17.302 2 16.676 2 16Z");
}
</style><g class="cuyn6tgcc"><path class="u6o3dpq5o"/><path class="n_dgv493p"/></g>`,
		"fallback": "coolicons:database-lock-corner-bulk-sharp",
	});
}

export default Component;
