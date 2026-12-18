import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xcljgnb7f.css';
import '../../css/f/ft-xdob4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xcljgnb7f"/><path class="ft-xdob4n"/></g>`,
		"fallback": "nodo:toasted-bread",
	});
}

export default Component;
