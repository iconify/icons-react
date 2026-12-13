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
		"content": `<style>.xp99_yfum {
  fill: currentColor;
  d: path("m5 14.271l13.956-.875q.025-.327.035-.676Q19 12.371 19 12q0-.39-.01-.74q-.01-.348-.034-.675L5 9.71zm-1 1.073V8.637l15.877 1.01q.067.669.095 1.258Q20 11.495 20 12q0 .487-.028 1.076t-.095 1.259zm1-1.073V9.71z");
}
</style><path class="xp99_yfum"/>`,
		"fallback": "material-symbols-light:beam-low-outline-sharp",
	});
}

export default Component;
