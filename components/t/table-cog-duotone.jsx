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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tpisu5bka {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 1L17 1C19.2091 1 21 2.7909 21 5L21 10C21 10.5523 20.5523 11 20 11L14 11C12.3431 11 11 12.3431 11 14L11 20C11 20.5523 10.5523 21 10 21L5 21C2.7909 21 1 19.2091 1 17L1 5C1 2.7909 2.7909 1 5 1Z");
  stroke: none;
}

.xi0a9qouf {
  fill: currentColor;
  d: path("M5 2L17 2C18.6569 2 20 3.3431 20 5L20 8L2 8L2 5C2 3.3431 3.3431 2 5 2Z");
  stroke: none;
}

.xsddf-bmf {
  d: path("M10 20L5 20C3.3431 20 2 18.6569 2 17L2 5C2 3.3431 3.3431 2 5 2L17 2C18.6569 2 20 3.3431 20 5L20 10M2 8L20 8M2 14L10 14M8 8L8 20M20.6667 18C20.6667 19.4728 19.4728 20.6667 18 20.6667C16.5272 20.6667 15.3333 19.4728 15.3333 18C15.3333 16.5272 16.5272 15.3333 18 15.3333C19.4728 15.3333 20.6667 16.5272 20.6667 18ZM21.5417 18L22 18M20.5043 20.5043L20.8284 20.8284M18 21.5417L18 22M15.4957 20.5043L15.1716 20.8284M14.4583 18L14 18M15.4957 15.4957L15.1716 15.1716M18 14.4583L18 14M20.5043 15.4957L20.8284 15.1716");
}
</style><g class="nrj6p8qat"><path class="tpisu5bka"/><path class="xi0a9qouf"/><path class="xsddf-bmf"/></g>`,
		"fallback": "keyline-icons:table-cog-duotone",
	});
}

export default Component;
