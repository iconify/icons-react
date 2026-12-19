import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gqw3n3b-d.css';
import '../../css/b/b1kqu9bdo.css';
import '../../css/b/b5hgoib7a.css';
import '../../css/i/idj-zvtjl.css';
import '../../css/b/bwo-clbid.css';
import '../../css/v/v515dcp2q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gqw3n3b-d"/><path class="b1kqu9bdo"/><path class="b5hgoib7a"/></g><path class="idj-zvtjl"/><path class="bwo-clbid"/><path class="v515dcp2q"/></g>`,
		"fallback": "fmicon:3dcube-duotone",
	});
}

export default Component;
