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

.qeoz3sj9a {
  d: path("M2 6a1 1 0 0 1 2 0c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 7.794 7.743 8 9 8s2.66-.206 3.796-.773c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522a1 1 0 0 1 2 0c0 .676-.276 1.302-.708 1.814c-2.465 2.913-10.119 2.913-12.584 0C2.276 7.302 2 6.676 2 6m0 5a1 1 0 0 1 2 0c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 12.794 7.743 13 9 13s2.66-.206 3.796-.773c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522a1 1 0 0 1 2 0c0 .676-.276 1.302-.708 1.814c-2.465 2.913-10.119 2.913-12.584 0C2.276 12.302 2 11.676 2 11m15 7.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414Z");
}

.tvskohlxa {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v8a1 1 0 0 1-1 1a3 3 0 0 0-1.292.29a3 3 0 0 0-1.65 3.321a1 1 0 0 1-.8 1.188c-.745.135-1.501.202-2.258.201c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16Z");
}
</style><g class="cuyn6tgcc"><path class="tvskohlxa"/><path class="qeoz3sj9a"/></g>`,
		"fallback": "coolicons:database-check-corner-bulk-sharp",
	});
}

export default Component;
