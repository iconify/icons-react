import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ig0qezqdg.css';
import '../../css/f/f2pme4bgo.css';
import '../../css/e/eswtx4b2q.css';
import '../../css/b/bq4yjzble.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ig0qezqdg"/><path class="f2pme4bgo"/><path class="eswtx4b2q"/><path class="bq4yjzble"/></g>`,
		"fallback": "fmicon:reserve",
	});
}

export default Component;
