import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/arnoq7xax.css';
import '../../css/s/s630mqsjs.css';
import '../../css/f/fzo3jiu9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="arnoq7xax"/><path class="s630mqsjs"/><path class="fzo3jiu9w"/></g>`,
		"fallback": "fmicon:tag-user",
	});
}

export default Component;
