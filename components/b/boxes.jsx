import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/tv3sjqbkv.css';
import '../../css/n/nmxasgb2t.css';
import '../../css/l/ly-x00sth.css';
import '../../css/y/yycir2bii.css';
import '../../css/k/ku51s8bno.css';
import '../../css/b/b18t71b5y.css';
import '../../css/x/xczcciqdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="tv3sjqbkv wm-shadow"/><path class="nmxasgb2t wm-shadow"/><path class="ly-x00sth"/><path class="yycir2bii"/><path class="ku51s8bno"/><path class="b18t71b5y"/><path class="xczcciqdy"/></g>`,
		"fallback": "withicons-brutal:boxes",
	});
}

export default Component;
