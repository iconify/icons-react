import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z5p-vo4og.css';
import '../../css/v/vas6i4b-i.css';
import '../../css/i/iwgvmeuuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z5p-vo4og"/><path class="vas6i4b-i"/><path class="iwgvmeuuy"/></g>`,
		"fallback": "fmicon:warning-2-broken",
	});
}

export default Component;
