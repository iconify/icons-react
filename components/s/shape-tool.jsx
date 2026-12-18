import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/ssg8ofbfu.css';
import '../../css/r/rgd0vei8e.css';
import '../../css/l/ldn04ybda.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ssg8ofbfu"/><rect class="rgd0vei8e"/><path class="ldn04ybda"/></g>`,
		"fallback": "nodo:shape-tool",
	});
}

export default Component;
