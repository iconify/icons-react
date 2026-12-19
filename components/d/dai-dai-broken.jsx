import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mvwdxhb3l.css';
import '../../css/w/w8ao49ban.css';
import '../../css/l/lfxqtqbga.css';
import '../../css/u/uvukslrpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mvwdxhb3l"/><path class="w8ao49ban"/><path class="lfxqtqbga"/><path class="uvukslrpe"/></g>`,
		"fallback": "fmicon:dai-dai-broken",
	});
}

export default Component;
