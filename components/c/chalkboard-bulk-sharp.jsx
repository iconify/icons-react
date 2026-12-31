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

.fguugsb7v {
  d: path("M12.052 10.977c.107-.125.191-.273.278-.413c.121-.196.245-.393.38-.581q.263-.368.583-.69a.999.999 0 1 1 1.414 1.414c-.269.27-.477.586-.676.909c-.191.309-.387.619-.658.866A2 2 0 0 1 12 13c-.429 0-.851-.117-1.192-.383a1.93 1.93 0 0 1-.632-.926C9.996 11.149 10 10.565 10 10c0-.222.001-.446-.013-.668a2 2 0 0 0-.043-.328c-.27.036-.503.296-.663.496q-.675.843-1.332 2.816a1.001 1.001 0 0 1-1.898-.632q.771-2.312 1.668-3.434C8.296 7.53 9.047 7 10 7c.877 0 1.547.478 1.824 1.309c.18.542.176 1.126.176 1.691c0 .305-.013.676.052.977m1.241 7.316l5-5a1 1 0 0 1 1.414 0l2 2a1 1 0 0 1 0 1.414l-5 5a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 0-1.414");
}

.ybitkes-a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2h18a1 1 0 0 1 1 1v7.529a1 1 0 0 1-1.499.867a3.01 3.01 0 0 0-3.626.479l-5 5a3 3 0 0 0-.481.626a1 1 0 0 1-.865.499H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="ybitkes-a"/><path class="fguugsb7v"/></g>`,
		"fallback": "coolicons:chalkboard-bulk-sharp",
	});
}

export default Component;
