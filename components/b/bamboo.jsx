import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yk1-gsskd.css';
import '../../css/v/vgyz--bez.css';
import '../../css/p/p5xz1ey4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="yk1-gsskd"/><rect class="vgyz--bez"/><line x1="5.75" x2="10.25" y1="9" y2="9"/><line x1="5.75" x2="10.25" y1="15" y2="15"/><line x1="13.25" x2="17.75" y1="15.25" y2="15.25"/><path class="p5xz1ey4r"/></g>`,
		"fallback": "nodo:bamboo",
	});
}

export default Component;
