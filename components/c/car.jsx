import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/a/ag1o22bga.css';
import '../../css/s/sup5-hbot.css';
import '../../css/n/nu8hd-b9r.css';
import '../../css/g/gbvbo2bob.css';
import '../../css/e/eldg0fbyg.css';
import '../../css/x/xit_6cbli.css';
import '../../css/o/oy6phzvlv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="ag1o22bga"/><path class="sup5-hbot"/><path class="nu8hd-b9r"/><path class="gbvbo2bob"/><path class="eldg0fbyg"/><path class="xit_6cbli"/><path class="oy6phzvlv"/></g>`,
		"fallback": "biskit:car",
	});
}

export default Component;
