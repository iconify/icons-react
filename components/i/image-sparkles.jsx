import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a_hud5v9i.css';
import '../../css/y/yo5llbbun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a_hud5v9i"/><path class="yo5llbbun"/></g>`,
		"fallback": "vadivam:image-sparkles",
	});
}

export default Component;
