import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cb31fgb4t.css';
import '../../css/z/zzvhyubvt.css';
import '../../css/t/t2nvk-bdq.css';
import '../../css/i/ivk7m9_fl.css';
import '../../css/o/o2-gf5a3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cb31fgb4t wm-k"/><path class="wm-k zzvhyubvt"/><path class="t2nvk-bdq wm-k"/><path class="ivk7m9_fl wm-k"/><path class="o2-gf5a3q wm-k"/>`,
		"fallback": "withicons-bauhaus:candy-bucket",
	});
}

export default Component;
