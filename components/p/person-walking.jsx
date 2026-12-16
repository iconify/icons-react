import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/yml_57bft.css';
import '../../css/i/ifrg2gbza.css';
import '../../css/l/li-q437cj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="yml_57bft"/><path class="ifrg2gbza"/><path class="li-q437cj"/></g>`,
		"fallback": "withicons-bauhaus:person-walking",
	});
}

export default Component;
