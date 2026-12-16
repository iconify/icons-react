import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dsh5kxbnw.css';
import '../../css/z/zgdmwf9gf.css';
import '../../css/h/hu6jjld8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dsh5kxbnw"/><path class="zgdmwf9gf"/><path class="hu6jjld8g wm-a"/></g>`,
		"fallback": "withicons:shankh",
	});
}

export default Component;
