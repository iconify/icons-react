import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zmbk_8d3l.css';
import '../../css/x/xzu7r314a.css';
import '../../css/x/xcoxr1bib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zmbk_8d3l"/><path class="xzu7r314a"/><path class="xcoxr1bib"/></g>`,
		"fallback": "fmicon:align-top",
	});
}

export default Component;
