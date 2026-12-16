import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i2w7ppb3l.css';
import '../../css/l/lj16i_bet.css';
import '../../css/a/ac0ufjbpo.css';
import '../../css/k/kvd6n8bdq.css';
import '../../css/r/rozjs0fng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i2w7ppb3l wm-k"/><path class="lj16i_bet wm-k"/><path class="ac0ufjbpo wm-k"/><path class="kvd6n8bdq wm-shine"/><path class="rozjs0fng wm-deco"/>`,
		"fallback": "withicons-bauhaus:plumbob",
	});
}

export default Component;
