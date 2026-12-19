import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i89k866pa.css';
import '../../css/u/uuduodfqd.css';
import '../../css/d/d_4-1abqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i89k866pa"/><path class="uuduodfqd"/><path class="d_4-1abqo"/></g>`,
		"fallback": "fmicon:lamp-essetional-broken",
	});
}

export default Component;
