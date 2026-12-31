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

.r6s5zpbro {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9.767 4.524L8.299 3.056A7.001 7.001 0 0 1 19 9c0 1.271-.601 2.427-1.313 3.444Zm-3.616.627L16 15v1a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3v-1c0-.17-.141-.401-.225-.542q-.195-.325-.786-1.102C6.013 12.076 5 10.686 5 9a6.9 6.9 0 0 1 .551-2.725q.248-.589.6-1.124");
}

.zkhc96bjd {
  d: path("m3.707 1.293l19 19a.999.999 0 1 1-1.414 1.414l-19-19a.999.999 0 1 1 1.414-1.414M9 20h6a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="r6s5zpbro"/><path class="zkhc96bjd"/></g>`,
		"fallback": "coolicons:bulb-off-bulk-round",
	});
}

export default Component;
