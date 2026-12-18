import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/abxq94j6r.css';
import '../../css/g/gdue4wblw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="abxq94j6r"/><path class="gdue4wblw"/></g>`,
		"fallback": "nodo:intestines",
	});
}

export default Component;
