import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-a86b9uj.css';
import '../../css/e/eqbic1b4z.css';
import '../../css/i/i1sp_9bbu.css';
import '../../css/s/s3m8o9y2t.css';
import '../../css/q/qexsi6bzg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="z-a86b9uj"><path class="eqbic1b4z"/><path class="i1sp_9bbu"/></g><path class="s3m8o9y2t"/><path class="qexsi6bzg"/>`,
		"fallback": "pikaicons:grid-dashboard-circle-duo-stroke",
	});
}

export default Component;
