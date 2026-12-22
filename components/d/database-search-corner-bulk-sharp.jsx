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

.mlunm_boh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v5.859a1 1 0 0 1-.561.898a5.8 5.8 0 0 0-1.484 1.038c-.428.411-.79.885-1.074 1.407a5.8 5.8 0 0 0-.604 1.664a5.8 5.8 0 0 0-.073 1.809a1 1 0 0 1-.803 1.097c-.791.152-1.595.229-2.401.228c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16Z");
}

.pu3_qwkxe {
  d: path("M2 6a1 1 0 0 1 2 0c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 7.794 7.743 8 9 8s2.66-.206 3.796-.773c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522a1 1 0 0 1 2 0c0 .676-.276 1.302-.708 1.814c-2.465 2.913-10.119 2.913-12.584 0C2.276 7.302 2 6.676 2 6m0 5a1 1 0 0 1 2 0c0 .197.112.376.235.522c.583.689 1.785 1.084 2.636 1.264c1.463.309 3.107.291 4.558-.069a.998.998 0 1 1 .482 1.94A12 12 0 0 1 9 15c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 12.302 2 11.676 2 11m19.321 8.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-1.626-1.218a1.83 1.83 0 1 0-3.39-1.376a1.83 1.83 0 0 0 3.39 1.376");
}
</style><g class="cuyn6tgcc"><path class="mlunm_boh"/><path class="pu3_qwkxe"/></g>`,
		"fallback": "coolicons:database-search-corner-bulk-sharp",
	});
}

export default Component;
