import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bqxpnde-e {
  d: path("M19.9999 12C19.9999 13.0171 19.2407 13.9455 17.9902 14.6513");
}

.d6tvi9bgh {
  d: path("M20 12V15.4521");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.n6ck2tbod {
  d: path("M15.6974 15.5481C14.5916 15.8368 13.3339 16 12 16C7.5817 16 4 14.2091 4 12");
}

.owfysh-uj {
  d: path("M4 6C4 8.2091 7.5817 10 12 10C16.4183 10 20 8.2091 20 6C20 3.7909 16.4183 2 12 2C7.5817 2 4 3.7909 4 6Z");
}

.pnsqrfbsg {
  d: path("M15.7998 19.8999H19.9998");
}

.rj6qr9huu {
  d: path("M13.399 21.939C12.9447 21.9791 12.4772 22 12 22C7.5817 22 4 20.2091 4 18");
}

.slv365_-o {
  d: path("M4 18V6");
}

.tgq61ebpw {
  d: path("M17.8999 17.8V22");
}
</style><g class="hntgybcog"><path class="slv365_-o"/><path class="d6tvi9bgh"/><path class="owfysh-uj"/><path class="bqxpnde-e"/><path class="n6ck2tbod"/><path class="rj6qr9huu"/><path class="pnsqrfbsg"/><path class="tgq61ebpw"/></g>`,
		"fallback": "solar:database-plus-broken",
	});
}

export default Component;
