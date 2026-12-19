import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/odlk6kbnf.css';
import '../../css/b/biqa33bhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="odlk6kbnf"/><path class="biqa33bhc"/></g>`,
		"fallback": "fmicon:setting-broken",
	});
}

export default Component;
