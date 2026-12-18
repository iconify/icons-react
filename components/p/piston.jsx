import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s3emqz4kb.css';
import '../../css/j/japflxbfc.css';
import '../../css/w/w595rcb-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="s3emqz4kb"/><line x1="6" x2="18" y1="6" y2="6"/><line x1="6" x2="18" y1="9" y2="9"/><path class="japflxbfc"/><circle class="w595rcb-u"/></g>`,
		"fallback": "nodo:piston",
	});
}

export default Component;
