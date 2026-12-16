import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/g/gk26fvt2o.css';
import '../../css/s/s2euzkb9q.css';
import '../../css/j/jfdcwie-x.css';
import '../../css/s/snxa7sbkz.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="gk26fvt2o"/><path class="s2euzkb9q wm-shine"/><path class="jfdcwie-x wm-k"/><path class="snxa7sbkz wm-a"/><path class="i49wp7b0m wm-deco"/></g>`,
		"fallback": "withicons-kawaii:bug",
	});
}

export default Component;
