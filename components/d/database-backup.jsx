import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/b6xp7vlpn.css';
import '../../css/e/ehu8zvbqo.css';
import '../../css/n/nyintbblf.css';
import '../../css/g/gwgws0bvj.css';
import '../../css/a/a2ma57znn.css';
import '../../css/z/zfjpgaban.css';
import '../../css/k/khh58dbyc.css';
import '../../css/s/sq2tyac5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="b6xp7vlpn"/><path class="ehu8zvbqo"/><path class="nyintbblf"/><path class="gwgws0bvj"/><path class="a2ma57znn"/><path class="zfjpgaban"/><path class="khh58dbyc"/><path class="sq2tyac5m"/></g>`,
		"fallback": "matita:database-backup",
	});
}

export default Component;
