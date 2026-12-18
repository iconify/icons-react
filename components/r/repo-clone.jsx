import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4s3dlzse.css';
import '../../css/b/b0b7c8bch.css';
import '../../css/g/g6voyjq6t.css';
import '../../css/m/m0bu2gb4d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u4s3dlzse"/><path class="b0b7c8bch"/><path class="g6voyjq6t"/><line x1="12.25" x2="12.25" y1="5.75" y2="12.5"/><path class="m0bu2gb4d"/></g>`,
		"fallback": "nodo:repo-clone",
	});
}

export default Component;
