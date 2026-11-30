import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gzo6ztwko.css';
import '../../css/c/cya2h9bxi.css';
import '../../css/i/iuesphc6c.css';
import '../../css/y/y75e_vb7z.css';
import '../../css/c/cv51etbuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gzo6ztwko"/><path class="cya2h9bxi"/><path class="iuesphc6c"/><path class="y75e_vb7z"/><path class="cv51etbuj"/></g>`,
		"fallback": "kineticons:bell-check-duotone",
	});
}

export default Component;
