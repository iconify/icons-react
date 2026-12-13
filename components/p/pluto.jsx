import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uxs6gqbea.css';
import '../../css/i/i2sz0ql2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uxs6gqbea"/><path class="i2sz0ql2f"/></g>`,
		"fallback": "tabler:pluto",
	});
}

export default Component;
