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
		"content": `<style>.gkth0fbxp {
  d: path("M7.21849 6.79788C8.18959 6.17668 9.31229 5.84998 10.5004 5.84998C14.1004 5.84998 16.7004 8.84998 16.7004 13.95H3.90039C3.90039 12.0221 4.32909 10.3943 5.05679 9.11518");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.kz9f1tb-k {
  d: path("M12.2002 13.95L12.3002 17.05C12.3002 17.65 12.7002 18.15 13.3002 18.15H14.7002C15.3002 18.15 15.8002 17.65 15.7002 17.05L15.3002 13.95");
}

.nj_n4ubzg {
  d: path("M3.89961 13.95L2.09961 15.05");
}

.vwllrnbnm {
  d: path("M19.4004 12.25H19.4005");
}

.war2pbb5r {
  d: path("M8.09961 13.95L8.89961 10.45H12.0996L12.8996 13.95");
}

.xtqo9pbbj {
  d: path("M16.4219 11.243L18.6999 10.45C20.2999 9.85005 21.8999 10.85 21.8999 12.45C21.8999 14.05 20.4999 14.85 18.6999 14.55L16.6999 13.95");
}

.y0anp-3qv {
  d: path("M5.69991 13.95L5.29991 17.05C5.19991 17.65 5.69991 18.15 6.29991 18.15H7.69991C8.29991 18.15 8.69991 17.65 8.69991 17.05L8.79991 13.95");
}

.y3d9zkbdj {
  d: path("M8.90012 10.45L6.96582 6.96832");
}

.zy7h1-bsp {
  d: path("M12.0996 10.45L13.9984 7.03223");
}
</style><g class="hntgybcog"><path class="gkth0fbxp"/><path class="war2pbb5r"/><path class="y3d9zkbdj"/><path class="zy7h1-bsp"/><path class="xtqo9pbbj"/><path class="nj_n4ubzg"/><path class="y0anp-3qv"/><path class="kz9f1tb-k"/><path class="vwllrnbnm"/></g>`,
		"fallback": "solar:turtle-broken",
	});
}

export default Component;
