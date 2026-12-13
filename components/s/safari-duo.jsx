import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ngee8acte.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/flmw145rc.css';
import '../../css/f/fjq0pl70c.css';
import '../../css/e/egwplhi-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ngee8acte secondary"/><g class="dt0cm9dhy primary"><path class="flmw145rc"/><path class="fjq0pl70c"/><path class="egwplhi-f"/></g>`,
		"fallback": "iconaut:safari-duo",
	});
}

export default Component;
