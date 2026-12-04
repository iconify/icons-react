import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ea2rlqbam {
  fill: var(--svg-color--378065, #378065);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 4.2h-8.2l1.1-2.1h7.1z");
}

.fn1d2ub6n {
  fill: var(--svg-color--34d59a, #34d59a);
  d: path("M29.97 10v20l-7.68-6.79v6.66h-12V10zM12.71 27.46h7.17v-9.55l7.68 6.8V12.43l-14.85-.02z");
}
</style><path class="ea2rlqbam"/><path class="fn1d2ub6n"/>`,
		"fallback": "vscode-icons:folder-type-neon",
	});
}

export default Component;
