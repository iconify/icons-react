import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eegq0i89n.css';
import '../../css/i/i48k44b9w.css';
import '../../css/j/j3mhytb4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eegq0i89n"/><path class="i48k44b9w"/><path class="j3mhytb4s"/></g>`,
		"fallback": "fmicon:main-component-broken",
	});
}

export default Component;
