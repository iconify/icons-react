import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z6soqjb4o.css';
import '../../css/h/hrwqdnb5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="z6soqjb4o"/><path class="hrwqdnb5i"/><line x1="3" x2="21" y1="12.5" y2="12.5"/></g>`,
		"fallback": "nodo:briefcase",
	});
}

export default Component;
