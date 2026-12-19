import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f6txxbbfa.css';
import '../../css/g/gxo705l0w.css';
import '../../css/x/x26uvrb9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f6txxbbfa"/><path class="gxo705l0w"/><path class="x26uvrb9t"/></g>`,
		"fallback": "fmicon:location-cross-broken",
	});
}

export default Component;
