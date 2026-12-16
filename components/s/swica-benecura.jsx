import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a8y7hdczt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.016 13.647h3.069l1.089-1.736l1.704 4.082l1.306-2.443h2.413");
}

.b3si3fmfm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m13.973 29.072l1.469-.573a4.63 4.63 0 0 1 3.4.016l2.392.957a4.63 4.63 0 0 0 3.865-.196l9.432-4.933a1.643 1.643 0 0 0 .731-2.142l-.032-.07a1.64 1.64 0 0 0-1.964-.888l-4.606 1.379M33.186 11.9a3.4 3.4 0 0 0-3.399-3.4a3.39 3.39 0 0 0-2.91 1.648a3.4 3.4 0 0 0-3.461-1.604c-1.311.207-2.411 1.224-2.74 2.51a3.36 3.36 0 0 0 .121 2.061c.754 2.169 3.233 4.479 4.783 5.765a2.03 2.03 0 0 0 2.595 0c1.55-1.286 4.03-3.596 4.783-5.765c.145-.378.228-.787.228-1.216");
}

.igq4dzr1j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.126 33.084L21.522 39.5l-1.604-6.416l-1.604 6.416l-1.604-6.416m-5.586 5.713c.394.512.887.703 1.573.703h.95a1.6 1.6 0 0 0 1.6-1.6v-.007a1.6 1.6 0 0 0-1.6-1.601H12.6a1.6 1.6 0 0 1-1.603-1.602c0-.887.72-1.606 1.606-1.606h.945c.686 0 1.18.19 1.573.703m16.287 3.561v.027a2.125 2.125 0 1 1-4.25 0v-2.166a2.125 2.125 0 0 1 4.25 0v.027m4.891 2.139h-2.843m-.704 2.125l2.125-6.416l2.126 6.416m-11.505-6.416L23.894 39.5M12.587 22.756c.042-.01 4.105-1.113 6.508-1.765a5.65 5.65 0 0 1 3.416.144l2.668.97a1.643 1.643 0 0 1-.904 3.151l-4.046-.862");
}

.j3s9ivbxi {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}
</style><rect class="j3s9ivbxi"/><path class="igq4dzr1j"/><path class="b3si3fmfm"/><path class="a8y7hdczt"/>`,
		"fallback": "arcticons:swica-benecura",
	});
}

export default Component;
