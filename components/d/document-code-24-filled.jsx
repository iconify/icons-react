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
		"content": `<style>.b4xeiqlmr {
  fill: currentColor;
  d: path("M7.53 13.54a.75.75 0 0 1 1.44.424l-2.5 8.499a.751.751 0 0 1-1.44-.424zM12 8a2 2 0 0 0 2 2h6v10a2 2 0 0 1-2 2h-7.75c.482 0 .963-.198 1.308-.586l2-2.25a1.75 1.75 0 0 0 0-2.326l-2-2.25a1.75 1.75 0 0 0-1.582-.565a1.749 1.749 0 0 0-3.404-.766l-.78 2.651q.006-.078.007-.158A2.05 2.05 0 0 0 4 13.717V4a2 2 0 0 1 2-2h6zm-8.81 7.253a.75.75 0 0 1 1.12.996l-1.557 1.752l1.558 1.752a.75.75 0 0 1-1.121.996l-2-2.25a.75.75 0 0 1 0-.996zm6.562-.063a.75.75 0 0 1 1.059.063l2 2.25a.75.75 0 0 1 0 .996l-2 2.25a.75.75 0 0 1-1.121-.996L11.246 18L9.69 16.249a.75.75 0 0 1 .062-1.059m9.75-6.69H14a.5.5 0 0 1-.5-.5V2.5z");
}
</style><path class="b4xeiqlmr"/>`,
		"fallback": "fluent:document-code-24-filled",
	});
}

export default Component;
