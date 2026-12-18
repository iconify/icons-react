import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4s3dlzse.css';
import '../../css/b/b0b7c8bch.css';
import '../../css/g/g6voyjq6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u4s3dlzse"/><path class="b0b7c8bch"/><path class="g6voyjq6t"/><line x1="9" x2="15" y1="7.5" y2="7.5"/></g>`,
		"fallback": "nodo:repo",
	});
}

export default Component;
