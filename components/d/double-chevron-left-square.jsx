import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/v/vtkj4kt1g.css';
import '../../css/l/l52r6yblj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fowo-6w1j"/><path class="vtkj4kt1g"/><path class="l52r6yblj"/></g>`,
		"fallback": "biskit:double-chevron-left-square",
	});
}

export default Component;
