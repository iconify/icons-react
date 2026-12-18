import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y4kyzcctb.css';
import '../../css/u/u9xsd3bnu.css';
import '../../css/d/d7tdqzlya.css';
import '../../css/b/b5ja7wkwt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y4kyzcctb"/><path class="u9xsd3bnu"/><path class="d7tdqzlya"/><path class="b5ja7wkwt"/></g>`,
		"fallback": "biskit:emoji-confused",
	});
}

export default Component;
