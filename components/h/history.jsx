import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rvkddobwy.css';
import '../../css/i/ilptb6d0c.css';
import '../../css/v/vulvqzecs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rvkddobwy"/><path class="ilptb6d0c"/><path class="vulvqzecs"/></g>`,
		"fallback": "biskit:history",
	});
}

export default Component;
