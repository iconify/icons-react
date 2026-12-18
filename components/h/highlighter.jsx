import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uuav60sir.css';
import '../../css/g/gnocy0ucx.css';
import '../../css/v/v-vcjgutw.css';
import '../../css/z/zsnuxjbxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uuav60sir"/><path class="gnocy0ucx"/><path class="v-vcjgutw"/><path class="zsnuxjbxg"/></g>`,
		"fallback": "biskit:highlighter",
	});
}

export default Component;
