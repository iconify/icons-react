import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jgjjmz5ww.css';
import '../../css/l/ldhy71dwv.css';
import '../../css/b/bhgkydq8l.css';
import '../../css/p/pmuiqo95v.css';
import '../../css/f/fjh4efbca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jgjjmz5ww"/><path class="ldhy71dwv"/><path class="bhgkydq8l"/><path class="pmuiqo95v"/><path class="fjh4efbca"/></g>`,
		"fallback": "kineticons:bed-duotone",
	});
}

export default Component;
