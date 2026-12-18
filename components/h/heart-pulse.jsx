import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jhr0to7mv.css';
import '../../css/b/bbv8q4wqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jhr0to7mv"/><path class="bbv8q4wqg"/></g>`,
		"fallback": "biskit:heart-pulse",
	});
}

export default Component;
