import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/xm6r3zk5p.css';
import '../../css/o/og3wthb5b.css';
import '../../css/l/ly9vlq55y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="xm6r3zk5p"/><path class="og3wthb5b"/></g><path class="ly9vlq55y"/></g>`,
		"fallback": "fmicon:arrow-bottom-duotone",
	});
}

export default Component;
