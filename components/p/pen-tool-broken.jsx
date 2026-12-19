import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gz16p2-7w.css';
import '../../css/w/w76xmpyae.css';
import '../../css/k/kk6at7neb.css';
import '../../css/f/f5gxbfb8j.css';
import '../../css/a/alixhccac.css';
import '../../css/m/mu17a3spy.css';
import '../../css/t/t0jf9qbbv.css';
import '../../css/b/bzqyuzgdh.css';
import '../../css/g/gz9-73rbr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gz16p2-7w"/><path class="w76xmpyae"/><path class="kk6at7neb"/><path class="f5gxbfb8j"/><path class="alixhccac"/><path class="mu17a3spy"/><path class="t0jf9qbbv"/><path class="bzqyuzgdh"/><path class="gz9-73rbr"/></g>`,
		"fallback": "fmicon:pen-tool-broken",
	});
}

export default Component;
