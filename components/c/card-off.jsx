import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fuq08ccpj.css';
import '../../css/u/uyl6-zbeh.css';
import '../../css/s/szcuiob1d.css';
import '../../css/b/bg62b6k5y.css';
import '../../css/k/kucb1bbme.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fuq08ccpj"/><path class="uyl6-zbeh"/><path class="szcuiob1d"/><path class="bg62b6k5y"/><path class="kucb1bbme"/><path class="rsrhfac5n"/></g>`,
		"fallback": "biskit:card-off",
	});
}

export default Component;
